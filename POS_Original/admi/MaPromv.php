<?php

namespace Admi;

/**
 * MaPromv
 *
 * @Table(name="ma_promv")
 * @Entity
 */
class MaPromv {
	
    public function getASClassName()
    {
        return 'Admi.MaPromv';
    }

    /**
     * @var bigint $clave
     * @Id
     * @Column(name="clave", type="bigint", nullable=false)
     */
    public $clave;
    
    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=6, nullable=true)
     */
    public $cveArt;

    /**
     * @var string $descri
     *
     * @Column(name="descri", type="string", length=30, nullable=false)
     */
    public $descri;
    
    /**
     * @var string $descriTicket
     *
     * @Column(name="descri_ticket", type="string", length=20, nullable=true)
     */
    public $descriTicket;
    
    /**
     * @var string $descriScreen
     *
     * @Column(name="descri_screen", type="string", length=30, nullable=true)
     */
    public $descriScreen;
    
    /**
     * @var integer $uAlta
     *
     * @Column(name="u_alta", type="integer", nullable=true)
     */
    public $uAlta;

    /**
     * @var string $cvePrv
     *
     * @Column(name="cve_prv", type="string", length=6, nullable=true)
     */
    public $cvePrv;
    
    /**
     * @var string $tipApl
     *
     * @Column(name="tip_apl", type="string", length=1, nullable=true)
     */
    public $tipApl;

    /**
     * @var string $tipVig
     *
     * @Column(name="tip_vig", type="string", length=1, nullable=true)
     */
    public $tipVig;
    
    /**
     * @var string $tipEns
     *
     * @Column(name="tip_ens", type="string", length=1, nullable=true)
     */
    public $tipEns;
    
    /**
     * @var Zend_Date $fInicio
     *
     * @Column(name="f_inicio", type="date", nullable=true)
     */
    public $fInicio;
    
    /**
     * @var Zend_Date $fFinal
     *
     * @Column(name="f_final", type="date", nullable=true)
     */
    public $fFinal;

    /**
     * @var Zend_Date $fAlta
     *
     * @Column(name="f_alta", type="date", nullable=true)
     */
    public $fAlta;
    
    /**
     * @var string $mercado
     *
     * @Column(name="mercado", type="string", length=30, nullable=true)
     */
    public $mercado;
        
    /**
     * @var string $aplica
     *
     * @Column(name="aplica", type="string", length=1, nullable=true)
     */
    public $aplica;

    /**
     * @var string $visible
     *
     * @Column(name="visible", type="string", length=1, nullable=true)
     */
    public $visible;

    /**
     * @var string $aplNcr
     *
     * @Column(name="apl_ncr", type="string", length=1, nullable=true)
     */
    public $aplNcr;
    
	/**
     * @var decimal $cosProm
     *
     * @Column(name="cos_prom", type="decimal", nullable=true)
     */
    public $cosProm;

    /**
     * @var decimal $prePro
     *
     * @Column(name="pre_pro", type="decimal", nullable=true)
     */
    public $prePro;
    
    /**
     * @var string $cvePro
     *
     * @Column(name="cve_pro", type="string", length=6, nullable=true)
     */
    public $cvePro;
    
    
    /**
	 * @return the $cvePro
	 */
	public function getCvePro() {
		return $this->cvePro;
	}

	/**
	 * @param string $cvePro
	 */
	public function setCvePro($cvePro) {
		$this->cvePro = $cvePro;
	}

	/**
     * Set clave
     *
     * @param bigint $clave
     */
    public function setClave($clave)
    {
        $this->clave = $clave;
    }

    /**
     * Get clave
     *
     * @return bigint $clave
     */
    public function getClave()
    {
        return $this->clave;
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
     * Set descri
     *
     * @param string $descri
     */
    public function setDescri($descri)
    {
        $this->descri = $descri;
    }

    /**
     * Get descri
     *
     * @return string $descri
     */
    public function getDescri()
    {
        return $this->descri;
    }
    
    /**
     * Set descriTicket
     *
     * @param string $descriTicket
     */
    public function setDescriTicket($descriTicket)
    {
        $this->descriTicket = $descriTicket;
    }

    /**
     * Get descriTicket
     *
     * @return string $descriTicket
     */
    public function getDescriTicket()
    {
        return $this->descriTicket;
    }
    
    /**
     * Set descriScreen
     *
     * @param string $descriScreen
     */
    public function setDescriScreen($descriScreen)
    {
        $this->descriScreen = $descriScreen;
    }

    /**
     * Get descriScreen
     *
     * @return string $descriScreen
     */
    public function getDescriScreent()
    {
        return $this->descriScreen;
    }
    
	/**
     * Set uAlta
     *
     * @param integer $uAlta
     */
    public function setUAlta($uAlta)
    {
        $this->uAlta = $uAlta;
    }

    /**
     * Get uAlta
     *
     * @return integer $uAlta
     */
    public function getUAlta()
    {
        return $this->uAlta;
    }
    
    /**
     * Set cvePrv
     *
     * @param string $cvePrv
     */
    public function setCvePrv($cvePrv)
    {
        $this->cvePrv = $cvePrv;
    }

    /**
     * Get cvePrv
     *
     * @return string $cvePrv
     */
    public function getCvePrv()
    {
        return $this->cvePrv;
    }
 
    /**
     * Set tipApl
     *
     * @param string $tipApl
     */
    public function setTipApl($tipApl)
    {
        $this->tipApl = $tipApl;
    }

    /**
     * Get tipApl
     *
     * @return string $tipApl
     */
    public function getTipApl()
    {
        return $this->tipApl;
    }
    
    /**
     * Set tipVig
     *
     * @param string $tipVig
     */
    public function setTipVig($tipVig)
    {
        $this->tipVig = $tipVig;
    }

    /**
     * Get tipVig
     *
     * @return string $tipVig
     */
    public function getTipVig()
    {
        return $this->tipVig;
    }
    
	/**
     * Set tipEns
     *
     * @param string $tipEns
     */
    public function setTipEns($tipEns)
    {
        $this->tipEns = $tipEns;
    }

    /**
     * Get tipEns
     *
     * @return string $tipEns
     */
    public function getTipEns()
    {
        return $this->tipEns;
    }
    
    /**
     * Set fInicio
     *
     * @param date $fInicio
     */
    public function setFInicio($fInicio)
    {
        $this->fInicio = $fInicio;
    }

    /**
     * Get fInicio
     *
     * @return date $fInicio
     */
    public function getFInicio()
    {
        return $this->fInicio;
    }    
    
    /**
     * Set fFinal
     *
     * @param date $fFinal
     */
    public function setFFinal($fFinal)
    {
        $this->fFinal = $fFinal;
    }

    /**
     * Get fFinal
     *
     * @return date $fFinal
     */
    public function getFFinal()
    {
        return $this->fFinal;
    }    
       
    /**
     * Set fAlta
     *
     * @param date $fAlta
     */
    public function setFAlta($fAlta)
    {
        $this->fAlta = $fAlta;
    }

    /**
     * Get fAlta
     *
     * @return date $fAlta
     */
    public function getFAlta()
    {
        return $this->fAlta;
    }    
    
    /**
     * Set mercado
     *
     * @param string $mercado
     */
    public function setMercado($mercado)
    {
        $this->mercado = $mercado;
    }

    /**
     * Get mercado
     *
     * @return string $mercado
     */
    public function getMercado()
    {
        return $this->mercado;
    }    
    
    /**
     * Set aplica
     *
     * @param string $aplica
     */
    public function setAplica($aplica)
    {
        $this->aplica = $aplica;
    }

    /**
     * Get aplica
     *
     * @return string $aplica
     */
    public function getAplica()
    {
        return $this->aplica;
    } 
    
    /**
     * Set visible
     *
     * @param string $visible
     */
    public function setVisible($visible)
    {
        $this->visible = $visible;
    }

    /**
     * Get visible
     *
     * @return string $visible
     */
    public function getVisible()
    {
        return $this->visible;
    } 
    
    /**
     * Set aplNcr
     *
     * @param string $aplNcr
     */
    public function setAplNcr($aplNcr)
    {
        $this->visible = $aplNcr;
    }

    /**
     * Get aplNcr
     *
     * @return string $aplNcr
     */
    public function getAplNcr()
    {
        return $this->aplNcr;
    } 
    
    /**
     * Set cosProm
     *
     * @param decimal $cosProm
     */
    public function setCosProm($cosProm)
    {
        $this->cosProm = $cosProm;
    }

    /**
     * Get cosProm
     *
     * @return decimal $cosProm
     */
    public function getCosProm()
    {
        return $this->cosProm;
    }
    
    /**
     * Set prePro
     *
     * @param decimal $prePro
     */
    public function setPrePro($prePro)
    {
        $this->prePro = $prePro;
    }

    /**
     * Get prePro
     *
     * @return decimal $prePro
     */
    public function getPrePro()
    {
        return $this->prePro;
    }
    
}

?>