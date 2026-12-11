<?php

namespace Admi;

/**
 * DeArtic
 *
 * @Table(name="de_artic")
 * @Entity
 */
class DeArtic
{
    public function getASClassName()
    {
        return 'Admi.DeArtic';
    }
   
    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=30, nullable=true)
     * @Id
     */
    public $cveArt;
    
    /**
     * @var string $numDat
     *
     * @Column(name="num_dat", type="string", length=2, nullable=true)
     * @Id
     */
    public $numDat;

    /**
     * @var string $dato
     *
     * @Column(name="dato", type="string", length=40, nullable=true)
     */
    public $dato;

    /**
     * @var string $status
     *
     * @Column(name="status", type="string", length=1, nullable=true)
     */
    public $status;


    /**
	 * @return the $status
	 */
	public function getStatus() {
		return $this->status;
	}

	/**
	 * @param string $status
	 */
	public function setStatus($status) {
		$this->status = $status;
	}

	/**
     * Set cveArt
     *
     * @param string $cveArt
     */
    public function setCveArt($cveArt)
    {
        $this->cveArt = $cveArt;
    }

    /**
     * Get cveArt
     *
     * @return string $cveArt
     */
    public function getCveArt()
    {
        return $this->cveArt;
    }

    /**
     * Set numDat
     *
     * @param string $numDat
     */
    public function setNumDat($numDat)
    {
        $this->numDat = $numDat;
    }

    /**
     * Get numDat
     *
     * @return string $numDat
     */
    public function getNumDat()
    {
        return $this->numDat;
    }

    /**
     * Set dato
     *
     * @param string $dato
     */
    public function setDato($dato)
    {
        $this->dato = $dato;
    }

    /**
     * Get dato
     *
     * @return string $dato
     */
    public function getDato()
    {
        return $this->dato;
    }

}